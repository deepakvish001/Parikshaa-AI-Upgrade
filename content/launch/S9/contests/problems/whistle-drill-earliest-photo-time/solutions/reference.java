import java.io.*;
import java.math.BigInteger;
import java.util.*;

public class Main {
    // p[i] (0-based) is where the athlete on spot i runs. Return the number of whistles as text, or "-1".
    static String earliestWhistle(int n, int[] p, String s, String t) {
        boolean[] seen = new boolean[n];
        BigInteger k = BigInteger.ZERO, step = BigInteger.ONE;
        int[] loop = new int[n];
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            int size = 0;
            for (int i = start; !seen[i]; i = p[i]) {
                seen[i] = true;  // viz: walk
                loop[size++] = i;
            }
            char[] word = new char[size];
            for (int j = 0; j < size; j++) word[j] = s.charAt(loop[j]);
            int[] fail = new int[size];
            for (int j = 1, m = 0; j < size; j++) {
                while (m > 0 && word[j] != word[m]) m = fail[m - 1];
                if (word[j] == word[m]) m++;
                fail[j] = m;
            }
            int period = size - fail[size - 1];
            if (size % period != 0) period = size;
            int first = -1;
            for (int j = 0, m = 0; j < 2 * size - 1; j++) {
                char letter = t.charAt(loop[j % size]);
                while (m > 0 && letter != word[m]) m = fail[m - 1];
                if (letter == word[m]) m++;
                if (m == size) {
                    first = j - size + 1;
                    break;
                }
            }
            if (first < 0) return "-1";
            first %= period;
            BigInteger bp = BigInteger.valueOf(period);
            int have = k.mod(bp).intValue(), move = step.mod(bp).intValue();
            int x = 0;
            while (x < period && (have + (long) x * move) % period != first) x++;
            if (x == period) return "-1";
            k = k.add(step.multiply(BigInteger.valueOf(x)));
            int a = move, b = period;
            while (a != 0) {
                int r = b % a;
                b = a;
                a = r;
            }
            step = step.multiply(BigInteger.valueOf(period / b));  // viz: merge
        }
        return k.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt() - 1;
        String s = in.next();
        String t = in.next();
        System.out.println(earliestWhistle(n, p, s, t));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
